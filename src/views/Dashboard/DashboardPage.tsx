import { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../../store/store';
import {
    addTodo,
    deleteTodo,
    toggleTodoStatus,
} from '../../store/todoSlice';
import { logout } from '../../store/authSlice';
import { useNavigate } from 'react-router-dom';

type FilterType = 'all' | 'active' | 'inactive';

const DashboardPage = () => {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();

    const todos = useSelector(
        (state: RootState) => state.todos.todos,
    );

    const [title, setTitle] = useState('');
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState<FilterType>('all');

    const filteredTodos = useMemo(() => {
        return todos.filter((todo) => {
            const matchesSearch = todo.title
                .toLowerCase()
                .includes(search.toLowerCase());

            const matchesFilter =
                filter === 'all' || todo.status === filter;

            return matchesSearch && matchesFilter;
        });
    }, [todos, search, filter]);

    const handleAdd = () => {
        const value = title.trim();

        if (!value) {
            return;
        }

        dispatch(addTodo(value));
        setTitle('');
    };

    const handleLogout = () => {
        dispatch(logout());
        navigate('/');
    };


    const totalCount = todos.length;

const activeCount = todos.filter(
    (todo) => todo.status === 'active',
).length;

const inactiveCount = todos.filter(
    (todo) => todo.status === 'inactive',
).length;
    return (
        <div className="min-vh-100 bg-light">
            <nav className="navbar navbar-dark bg-primary">
                <div className="container">
                    <span className="navbar-brand">
                        Todo Dashboard
                    </span>

                    <button
                        className="btn btn-light"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </div>
            </nav>

            




            <div className="container py-4">
                <div className="row g-3 mb-4">
    <div className="col-md-4">
        <button
            type="button"
            className={`card w-100 text-start border-0 shadow-sm ${
                filter === 'all' ? 'border border-primary' : ''
            }`}
            onClick={() => setFilter('all')}
        >
            <div className="card-body">
                <p className="text-muted mb-1">
                    All Items
                </p>

                <h3 className="mb-0">
                    {totalCount}
                </h3>
            </div>
        </button>
    </div>

    <div className="col-md-4">
        <button
            type="button"
            className={`card w-100 text-start border-0 shadow-sm ${
                filter === 'active' ? 'border border-success' : ''
            }`}
            onClick={() => setFilter('active')}
        >
            <div className="card-body">
                <p className="text-muted mb-1">
                    Active
                </p>

                <h3 className="mb-0">
                    {activeCount}
                </h3>
            </div>
        </button>
    </div>

    <div className="col-md-4">
        <button
            type="button"
            className={`card w-100 text-start border-0 shadow-sm ${
                filter === 'inactive' ? 'border border-secondary' : ''
            }`}
            onClick={() => setFilter('inactive')}
        >
            <div className="card-body">
                <p className="text-muted mb-1">
                    Inactive
                </p>

                <h3 className="mb-0">
                    {inactiveCount}
                </h3>
            </div>
        </button>
    </div>
</div>

                <div className="card shadow-sm border-0">
                    <div className="card-body">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <h3 className="mb-0">Items</h3>
                        </div>

                        {/* Add Item */}
                        <div className="row g-2 mb-4">
                            <div className="col-md-10">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter item name"
                                    value={title}
                                    onChange={(e) =>
                                        setTitle(e.target.value)
                                    }
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            handleAdd();
                                        }
                                    }}
                                />
                            </div>

                            <div className="col-md-2">
                                <button
                                    className="btn btn-primary w-100"
                                    onClick={handleAdd}
                                >
                                    Add Item
                                </button>
                            </div>
                        </div>

                        {/* Search + Filter */}
                        <div className="row g-2 mb-4">
                            <div className="col-md-8">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Search item..."
                                    value={search}
                                    onChange={(e) =>
                                        setSearch(e.target.value)
                                    }
                                />
                            </div>

                            <div className="col-md-4">
                                <select
                                    className="form-select"
                                    value={filter}
                                    onChange={(e) =>
                                        setFilter(
                                            e.target.value as FilterType,
                                        )
                                    }
                                >
                                    <option value="all">
                                        All
                                    </option>
                                    <option value="active">
                                        Active
                                    </option>
                                    <option value="inactive">
                                        Inactive
                                    </option>
                                </select>
                            </div>
                        </div>

                        {/* Todo List */}
                        {filteredTodos.length === 0 ? (
                            <div className="text-center text-muted py-5">
                                No items found
                            </div>
                        ) : (
                            <div className="list-group">
                                {filteredTodos.map((todo) => (
                                    <div
                                        key={todo.id}
                                        className="list-group-item d-flex justify-content-between align-items-center"
                                    >
                                        <div>
                                            <h6 className="mb-1">
                                                {todo.title}
                                            </h6>

                                            <span
                                                className={`badge ${
                                                    todo.status === 'active'
                                                        ? 'bg-success'
                                                        : 'bg-secondary'
                                                }`}
                                            >
                                                {todo.status}
                                            </span>
                                        </div>

                                        <div className="d-flex gap-2">
                                            <button
                                                className="btn btn-sm btn-outline-primary"
                                                onClick={() =>
                                                    dispatch(
                                                        toggleTodoStatus(
                                                            todo.id,
                                                        ),
                                                    )
                                                }
                                            >
                                                {todo.status === 'active'
                                                    ? 'Make Inactive'
                                                    : 'Make Active'}
                                            </button>

                                            <button
                                                className="btn btn-sm btn-outline-danger"
                                                onClick={() =>
                                                    dispatch(
                                                        deleteTodo(
                                                            todo.id,
                                                        ),
                                                    )
                                                }
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;

