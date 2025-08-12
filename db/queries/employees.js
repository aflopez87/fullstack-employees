import db from "#db/client"; // make sure to import db from client

/** @returns the employee created according to the provided details */
export async function createEmployee({ name, birthday, salary }) {
  // TODO
  // defines the SQL query to insert a new employee
  const query = `
    INSERT INTO employees (name, birthday, salary)
    VALUES ($1, $2, $3)
    RETURNING *;
    `;
    // organizes values to match placeholders in the query
    const values = [name, birthday, salary];
    // executes SQL query using the databse client and waits for result
    const result = await db.query(query, values);
    // returns first row from the result, the new employee
    return result.rows[0];

    // Completed TODO
};


// === Part 2 ===

/** @returns all employees */
export async function getEmployees() {
  // TODO
  // defines SQL query to select all employees
  const query = `
    SELECT * FROM employees;
    `;
    // executs SQL query using the database client and waits for result
    const result = await db.query(query);
    // returns all rows from the result
    return result.rows;
};
  // Completed TODO

/**
 * @returns the employee with the given id
 * @returns undefined if employee with the given id does not exist
 */
export async function getEmployee(id) {
  // TODO
  // defines SQL query to select employee by id
  const query = `
    SELECT * FROM employees
    WHERE id = $1;
    `;
    // organizes values matching placeholders in query
    const values = [id];
    // executs SQL query using the database client and waits for result
    const result = await db.query(query, values);
    // returns employee with result id
    return result.rows[0];
    // Completed TODO`
};

/**
 * @returns the updated employee with the given id
 * @returns undefined if employee with the given id does not exist
 */
export async function updateEmployee({ id, name, birthday, salary }) {
  // TODO
  const query = `
    UPDATE employees
    SET name = $1, birthday = $2, salary = $3
    WHERE id = $4
    RETURNING *;
    `;
    //
    const values = [name, birthday, salary, id];
    // executs SQL query using the database client and waits for result
    const result = await db.query(query, values);
    // returns updated employee
    return result.rows[0];
    // Completed TODO`
};

/**
 * @returns the deleted employee with the given id
 * @returns undefined if employee with the given id does not exist
 */
export async function deleteEmployee(id) {
  // TODO
  // defines SQL query to delete employee by id
  const query = `
    DELETE FROM employees
    WHERE id = $1
    RETURNING *
    `;
    // executs SQL query using the database client and waits for result
    const values = [id];
    // executs SQL query using the database client and waits for result
    const result = await db.query(query, values);
    // returns deleted employee
    return result.rows[0];
    // Completed TODO`
};
