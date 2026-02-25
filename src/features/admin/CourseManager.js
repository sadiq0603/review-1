import React from 'react';

const CourseManager = () => {
    return (
        <div>
            <h2>Course Manager</h2>

            {/* Add Course Button */}
            <button>Create Course</button>

            {/* Course List */}
            <ul>
                {/* Example Course Item */}
                <li>
                    <span>Software Engineering</span>
                    <button>Edit</button>
                    <button>Delete</button>
                    <button>Assign Outcomes</button>
                </li>
            </ul>
        </div>
    );
};

export default CourseManager;
