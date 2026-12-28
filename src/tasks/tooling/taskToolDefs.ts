import { defineTool } from '~/utils/chat/tools-public';

const listIdArg = { type: 'string', description: 'Task list post id' };

export const taskToolDefs = [
    defineTool({
        type: 'function' as const,
        function: {
            name: 'or3_tasks_create_list',
            description: 'Create a new task list',
            parameters: {
                type: 'object' as const,
                properties: { title: { type: 'string' } },
                required: ['title'],
            },
        },
        ui: {
            label: 'Create a task list',
            icon: 'pixelarticons:plus',
            defaultEnabled: true,
            category: 'Tasks',
        },
    }),
    defineTool({
        type: 'function' as const,
        function: {
            name: 'or3_tasks_update_list',
            description: 'Rename/update a task list',
            parameters: {
                type: 'object' as const,
                properties: { listId: listIdArg, title: { type: 'string' } },
                required: ['listId', 'title'],
            },
        },
        ui: {
            label: 'Rename a task list',
            icon: 'pixelarticons:edit',
            defaultEnabled: true,
            category: 'Tasks',
        },
    }),
    defineTool({
        type: 'function' as const,
        function: {
            name: 'or3_tasks_delete_list',
            description: 'Delete a task list',
            parameters: {
                type: 'object' as const,
                properties: { listId: listIdArg },
                required: ['listId'],
            },
        },
        ui: {
            label: 'Delete a task list',
            icon: 'pixelarticons:trash',
            defaultEnabled: true,
            category: 'Tasks',
        },
    }),
    defineTool({
        type: 'function' as const,
        function: {
            name: 'or3_tasks_search_lists',
            description:
                'Search task lists by list title and task/subtask text, returning matching list previews',
            parameters: {
                type: 'object' as const,
                properties: {
                    query: { type: 'string' },
                    limit: { type: 'number', minimum: 1, maximum: 20 },
                },
                required: ['query'],
            },
        },
        ui: {
            label: 'Search task lists',
            icon: 'pixelarticons:search',
            defaultEnabled: true,
            category: 'Tasks',
        },
    }),
    defineTool({
        type: 'function' as const,
        function: {
            name: 'or3_tasks_add_item',
            description: 'Add an item to a task list',
            parameters: {
                type: 'object' as const,
                properties: { listId: listIdArg, title: { type: 'string' }, notes: { type: 'string' } },
                required: ['listId', 'title'],
            },
        },
        ui: {
            label: 'Add a task', icon: 'pixelarticons:plus', defaultEnabled: true, category: 'Tasks',
            approval: { question: 'Add “{title}” to {listId}?', rememberLabel: 'Always allow adding tasks' },
        },
    }),
    defineTool({ type: 'function' as const, function: { name: 'or3_tasks_remove_item', description: 'Remove a task item', parameters: { type: 'object' as const, properties: { listId: listIdArg, taskId: { type: 'string' } }, required: ['listId', 'taskId'] } }, ui: { label: 'Remove a task', icon: 'pixelarticons:trash', defaultEnabled: true, category: 'Tasks' } }),
    defineTool({ type: 'function' as const, function: { name: 'or3_tasks_update_item', description: 'Update task fields', parameters: { type: 'object' as const, properties: { listId: listIdArg, taskId: { type: 'string' }, title: { type: 'string' }, status: { type: 'string', enum: ['todo', 'doing', 'done'] }, due_at: { type: 'number' } }, required: ['listId', 'taskId'] } }, ui: { label: 'Edit a task', icon: 'pixelarticons:edit', defaultEnabled: true, category: 'Tasks' } }),
    defineTool({ type: 'function' as const, function: { name: 'or3_tasks_reorganize', description: 'Reorder tasks by id list', parameters: { type: 'object' as const, properties: { listId: listIdArg, orderedTaskIds: { type: 'array', items: { type: 'string' } } }, required: ['listId', 'orderedTaskIds'] } }, ui: { label: 'Reorganize tasks', icon: 'pixelarticons:sort', defaultEnabled: true, category: 'Tasks' } }),
    defineTool({ type: 'function' as const, function: { name: 'or3_tasks_create_subtask', description: 'Create subtask under task', parameters: { type: 'object' as const, properties: { listId: listIdArg, taskId: { type: 'string' }, title: { type: 'string' } }, required: ['listId', 'taskId', 'title'] } }, ui: { label: 'Add a subtask', icon: 'pixelarticons:plus-box', defaultEnabled: true, category: 'Tasks' } }),
    defineTool({ type: 'function' as const, function: { name: 'or3_tasks_complete_subtask', description: 'Mark subtask done/undone', parameters: { type: 'object' as const, properties: { listId: listIdArg, taskId: { type: 'string' }, subtaskId: { type: 'string' }, done: { type: 'boolean' } }, required: ['listId', 'taskId', 'subtaskId'] } }, ui: { label: 'Complete a subtask', icon: 'pixelarticons:check', defaultEnabled: true, category: 'Tasks' } }),
    defineTool({ type: 'function' as const, function: { name: 'or3_tasks_remove_subtask', description: 'Remove subtask from task', parameters: { type: 'object' as const, properties: { listId: listIdArg, taskId: { type: 'string' }, subtaskId: { type: 'string' } }, required: ['listId', 'taskId', 'subtaskId'] } }, ui: { label: 'Remove a subtask', icon: 'pixelarticons:minus-box', defaultEnabled: true, category: 'Tasks' } }),
    defineTool({ type: 'function' as const, function: { name: 'or3_tasks_sort_by_difficulty', description: 'Sort tasks by AI difficulty', parameters: { type: 'object' as const, properties: { listId: listIdArg, mode: { type: 'string', enum: ['hardest', 'easiest'] } }, required: ['listId', 'mode'] } }, ui: { label: 'Sort tasks by difficulty', icon: 'pixelarticons:chart-bar', defaultEnabled: true, category: 'Tasks' } }),
] as const;
