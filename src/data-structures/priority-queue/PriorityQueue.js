import MinHeap from '../heap/MinHeap';
import Comparator from '../../utils/comparator/Comparator';

// It is the same as min heap except that when comparing two elements
// we take into account its priority instead of the element's value.
export default class PriorityQueue extends MinHeap {
  constructor() {
    // Call MinHip constructor first.
    super();

    // Setup priorities map.
    this.priorities = new Map();

    // Setup insertion order map so items with equal priorities are polled in
    // the order they were added (FIFO), instead of in heap layout order.
    this.insertionOrder = new Map();
    this.nextInsertionOrder = 0;

    // Setup item counts map. The same item can be added more than once, and it
    // stays in the heap as separate copies, so a priority and an insertion
    // order record must be kept until the last copy leaves the queue.
    this.itemCounts = new Map();

    // Use custom comparator for heap elements that will take element priority
    // instead of element value into account.
    this.compare = new Comparator(this.comparePriority.bind(this));
  }

  /**
   * Add item to the priority queue.
   * @param {*} item - item we're going to add to the queue.
   * @param {number} [priority] - items priority.
   * @return {PriorityQueue}
   */
  add(item, priority = 0) {
    if (!this.itemCounts.has(item)) {
      this.insertionOrder.set(item, this.nextInsertionOrder);
      this.nextInsertionOrder += 1;
    }

    this.itemCounts.set(item, (this.itemCounts.get(item) || 0) + 1);
    this.priorities.set(item, priority);
    super.add(item);
    return this;
  }

  /**
   * Poll item with the highest priority from the queue.
   * @return {*}
   */
  poll() {
    const item = super.poll();

    if (item === null) {
      return item;
    }

    this.releaseItem(item);

    return item;
  }

  /**
   * Remove item from priority queue.
   * @param {*} item - item we're going to remove.
   * @param {Comparator} [customFindingComparator] - custom function for finding the item to remove
   * @return {PriorityQueue}
   */
  remove(item, customFindingComparator) {
    const comparator = customFindingComparator || this.compare;

    // Heap.remove drops every copy of the item, so the bookkeeping has to drop
    // the same number of copies.
    const numberOfCopies = this.find(item, comparator).length;

    super.remove(item, customFindingComparator);

    for (let iteration = 0; iteration < numberOfCopies; iteration += 1) {
      this.releaseItem(item);
    }

    return this;
  }

  /**
   * Drop one copy of the item from the bookkeeping maps. The priority and the
   * insertion order are removed only when the last copy is gone.
   * @param {*} item
   */
  releaseItem(item) {
    const copiesLeft = this.itemCounts.get(item) - 1;

    if (copiesLeft > 0) {
      this.itemCounts.set(item, copiesLeft);
      return;
    }

    this.itemCounts.delete(item);
    this.priorities.delete(item);
    this.insertionOrder.delete(item);
  }

  /**
   * Change priority of the item in a queue.
   * @param {*} item - item we're going to re-prioritize.
   * @param {number} priority - new item's priority.
   * @return {PriorityQueue}
   */
  changePriority(item, priority) {
    this.remove(item, new Comparator(this.compareValue));
    this.add(item, priority);
    return this;
  }

  /**
   * Find item by ite value.
   * @param {*} item
   * @return {Number[]}
   */
  findByValue(item) {
    return this.find(item, new Comparator(this.compareValue));
  }

  /**
   * Check if item already exists in a queue.
   * @param {*} item
   * @return {boolean}
   */
  hasValue(item) {
    return this.findByValue(item).length > 0;
  }

  /**
   * Compares priorities of two items.
   * Items with the same priority are ordered by their insertion order so that
   * a queue drains in FIFO order among equal priorities.
   * @param {*} a
   * @param {*} b
   * @return {number}
   */
  comparePriority(a, b) {
    const priorityA = this.priorities.get(a);
    const priorityB = this.priorities.get(b);

    if (priorityA === priorityB) {
      const orderA = this.insertionOrder.has(a) ? this.insertionOrder.get(a) : 0;
      const orderB = this.insertionOrder.has(b) ? this.insertionOrder.get(b) : 0;

      if (orderA === orderB) {
        return 0;
      }

      return orderA < orderB ? -1 : 1;
    }

    return priorityA < priorityB ? -1 : 1;
  }

  /**
   * Compares values of two items.
   * @param {*} a
   * @param {*} b
   * @return {number}
   */
  compareValue(a, b) {
    if (a === b) {
      return 0;
    }
    return a < b ? -1 : 1;
  }
}
