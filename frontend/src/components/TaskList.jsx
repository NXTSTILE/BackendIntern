import '../styles/TaskList.css';

function TaskList({ tasks, onEdit, onDelete, onStatusChange }) {
  const getPriorityLabel = (priority) => {
    const labels = { 0: 'Low', 1: 'Medium', 2: 'High' };
    return labels[priority] || 'Low';
  };

  const getPriorityClass = (priority) => {
    const classes = { 0: 'low', 1: 'medium', 2: 'high' };
    return classes[priority] || 'low';
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: '#ff9800',
      in_progress: '#2196f3',
      completed: '#4caf50',
    };
    return colors[status] || '#999';
  };

  return (
    <div className="tasks-grid">
      {tasks.map(task => (
        <div key={task.id} className="task-card">
          <div className="task-header">
            <h3>{task.title}</h3>
            <div className="task-badges">
              <span className={`priority ${getPriorityClass(task.priority)}`}>
                {getPriorityLabel(task.priority)}
              </span>
              <span
                className="status"
                style={{ backgroundColor: getStatusColor(task.status) }}
              >
                {task.status.replace('_', ' ')}
              </span>
            </div>
          </div>

          {task.description && (
            <p className="task-description">{task.description}</p>
          )}

          {task.user_email && (
            <div className="task-meta">
              <small>Created by: {task.user_email}</small>
            </div>
          )}

          {task.due_date && (
            <div className="task-due">
              <small>Due: {new Date(task.due_date).toLocaleDateString()}</small>
            </div>
          )}

          <div className="task-footer">
            <small className="task-date">
              {new Date(task.created_at).toLocaleDateString()}
            </small>
            <div className="task-actions">
              {task.status !== 'completed' && (
                <button
                  className="action-btn complete"
                  onClick={() => onStatusChange(task.id, 'completed')}
                  title="Mark as completed"
                >
                  ✓
                </button>
              )}
              <button
                className="action-btn edit"
                onClick={() => onEdit(task)}
                title="Edit"
              >
                ✎
              </button>
              <button
                className="action-btn delete"
                onClick={() => onDelete(task.id)}
                title="Delete"
              >
                🗑
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
