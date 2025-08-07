/**
 * A utility function to handle asynchronous route handlers in Express.
 * This function wraps an asynchronous function and ensures that any errors
 * occurring in the asynchronous code are passed to the `next` middleware,
 * which is typically an error-handling middleware in Express.
 *
 * @param {Function} requestHandler - The asynchronous route handler function.
 * @returns {Function} A new function that wraps the original handler and catches errors.
 */
const asyncHandler = (requestHandler) => {
    return (req, res, next) => {
        // Wrap the requestHandler in a Promise and handle any errors by passing them to `next`
        Promise
           .resolve(requestHandler(req, res, next))
           .catch((err) => next(err));
    };
};

export { asyncHandler };