export const globalErrorHandler = (err, req, res, next) => {

    const status = err.status || 500;
    const message = err.message || 'Internal Server Error';
    if (status >= 500 && process.env.NODE_ENV !== 'production') {
        console.error(err.stack || err);
    }

    return res.status(status).json({
        data: [],
        isSuccess: false,
        message,
        status,
    });
}