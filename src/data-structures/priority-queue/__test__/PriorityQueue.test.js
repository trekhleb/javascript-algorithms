import PriorityQueue from '../PriorityQueue';

describe('PriorityQueue', () => {
  it('should create default priority queue', () => {
    const priorityQueue = new PriorityQueue();

    expect(priorityQueue).toBeDefined();
  });

  it('should insert items to the queue and respect priorities', () => {
    const priorityQueue = new PriorityQueue();

    priorityQueue.add(10, 1);
    expect(priorityQueue.peek()).toBe(10);

    priorityQueue.add(5, 2);
    expect(priorityQueue.peek()).toBe(10);

    priorityQueue.add(100, 0);
    expect(priorityQueue.peek()).toBe(100);
  });

  it('should be possible to use objects in priority queue', () => {
    const priorityQueue = new PriorityQueue();

    const user1 = { name: 'Mike' };
    const user2 = { name: 'Bill' };
    const user3 = { name: 'Jane' };

    priorityQueue.add(user1, 1);
    expect(priorityQueue.peek()).toBe(user1);

    priorityQueue.add(user2, 2);
    expect(priorityQueue.peek()).toBe(user1);

    priorityQueue.add(user3, 0);
    expect(priorityQueue.peek()).toBe(user3);
  });

  it('should poll from queue with respect to priorities', () => {
    const priorityQueue = new PriorityQueue();

    priorityQueue.add(10, 1);
    priorityQueue.add(5, 2);
    priorityQueue.add(100, 0);
    priorityQueue.add(200, 0);

    expect(priorityQueue.poll()).toBe(100);
    expect(priorityQueue.poll()).toBe(200);
    expect(priorityQueue.poll()).toBe(10);
    expect(priorityQueue.poll()).toBe(5);
  });

  it('should poll items with equal priorities in the order they were added', () => {
    const priorityQueue = new PriorityQueue();

    priorityQueue.add(1);
    priorityQueue.add(2);
    priorityQueue.add(3);
    priorityQueue.add(4);

    expect(priorityQueue.poll()).toBe(1);
    expect(priorityQueue.poll()).toBe(2);
    expect(priorityQueue.poll()).toBe(3);
    expect(priorityQueue.poll()).toBe(4);
  });

  it('should put a re-added item at the end of its priority group', () => {
    const priorityQueue = new PriorityQueue();

    priorityQueue.add('a');
    priorityQueue.add('b');
    priorityQueue.add('c');

    expect(priorityQueue.poll()).toBe('a');

    priorityQueue.add('a');

    expect(priorityQueue.poll()).toBe('b');
    expect(priorityQueue.poll()).toBe('c');
    expect(priorityQueue.poll()).toBe('a');
  });

  it('should keep the priority of the remaining copy of an item that was added twice', () => {
    const priorityQueue = new PriorityQueue();

    priorityQueue.add('a', 1);
    priorityQueue.add('a', 1);
    priorityQueue.add('b', 2);

    expect(priorityQueue.poll()).toBe('a');

    priorityQueue.add('c', 1);

    expect(priorityQueue.poll()).toBe('a');
    expect(priorityQueue.poll()).toBe('c');
    expect(priorityQueue.poll()).toBe('b');
    expect(priorityQueue.poll()).toBe(null);
  });

  it('should forget an item only after its last copy is polled', () => {
    const priorityQueue = new PriorityQueue();

    priorityQueue.add('a', 1);
    priorityQueue.add('a', 1);

    priorityQueue.poll();

    expect(priorityQueue.itemCounts.get('a')).toBe(1);
    expect(priorityQueue.priorities.get('a')).toBe(1);
    expect(priorityQueue.insertionOrder.has('a')).toBe(true);

    priorityQueue.poll();

    expect(priorityQueue.itemCounts.size).toBe(0);
    expect(priorityQueue.priorities.size).toBe(0);
    expect(priorityQueue.insertionOrder.size).toBe(0);
  });

  it('should drop all copies of an item that is removed', () => {
    const priorityQueue = new PriorityQueue();

    priorityQueue.add('a');
    priorityQueue.add('a');
    priorityQueue.add('b');

    priorityQueue.remove('a');
    priorityQueue.add('a');

    expect(priorityQueue.poll()).toBe('b');
    expect(priorityQueue.poll()).toBe('a');
    expect(priorityQueue.isEmpty()).toBe(true);
    expect(priorityQueue.itemCounts.size).toBe(0);
    expect(priorityQueue.priorities.size).toBe(0);
    expect(priorityQueue.insertionOrder.size).toBe(0);
  });

  it('should ignore removal of an item that is not in the queue', () => {
    const priorityQueue = new PriorityQueue();

    priorityQueue.add('a');
    priorityQueue.remove('b');

    expect(priorityQueue.poll()).toBe('a');
    expect(priorityQueue.itemCounts.size).toBe(0);
  });

  it('should not keep priorities and insertion order of polled items', () => {
    const priorityQueue = new PriorityQueue();

    priorityQueue.add('a', 1);
    priorityQueue.add('b', 2);

    priorityQueue.poll();
    priorityQueue.poll();

    expect(priorityQueue.priorities.size).toBe(0);
    expect(priorityQueue.insertionOrder.size).toBe(0);
    expect(priorityQueue.poll()).toBe(null);
  });

  it('should compare items that are not in the queue as equal', () => {
    const priorityQueue = new PriorityQueue();

    expect(priorityQueue.comparePriority('a', 'b')).toBe(0);
  });

  it('should be possible to change priority of head node', () => {
    const priorityQueue = new PriorityQueue();

    priorityQueue.add(10, 1);
    priorityQueue.add(5, 2);
    priorityQueue.add(100, 0);
    priorityQueue.add(200, 0);

    expect(priorityQueue.peek()).toBe(100);

    priorityQueue.changePriority(100, 10);
    priorityQueue.changePriority(10, 20);

    expect(priorityQueue.poll()).toBe(200);
    expect(priorityQueue.poll()).toBe(5);
    expect(priorityQueue.poll()).toBe(100);
    expect(priorityQueue.poll()).toBe(10);
  });

  it('should be possible to change priority of internal nodes', () => {
    const priorityQueue = new PriorityQueue();

    priorityQueue.add(10, 1);
    priorityQueue.add(5, 2);
    priorityQueue.add(100, 0);
    priorityQueue.add(200, 0);

    expect(priorityQueue.peek()).toBe(100);

    priorityQueue.changePriority(200, 10);
    priorityQueue.changePriority(10, 20);

    expect(priorityQueue.poll()).toBe(100);
    expect(priorityQueue.poll()).toBe(5);
    expect(priorityQueue.poll()).toBe(200);
    expect(priorityQueue.poll()).toBe(10);
  });

  it('should be possible to change priority along with node addition', () => {
    const priorityQueue = new PriorityQueue();

    priorityQueue.add(10, 1);
    priorityQueue.add(5, 2);
    priorityQueue.add(100, 0);
    priorityQueue.add(200, 0);

    priorityQueue.changePriority(200, 10);
    priorityQueue.changePriority(10, 20);

    priorityQueue.add(15, 15);

    expect(priorityQueue.poll()).toBe(100);
    expect(priorityQueue.poll()).toBe(5);
    expect(priorityQueue.poll()).toBe(200);
    expect(priorityQueue.poll()).toBe(15);
    expect(priorityQueue.poll()).toBe(10);
  });

  it('should be possible to search in priority queue by value', () => {
    const priorityQueue = new PriorityQueue();

    priorityQueue.add(10, 1);
    priorityQueue.add(5, 2);
    priorityQueue.add(100, 0);
    priorityQueue.add(200, 0);
    priorityQueue.add(15, 15);

    expect(priorityQueue.hasValue(70)).toBe(false);
    expect(priorityQueue.hasValue(15)).toBe(true);
  });
});
