import React from 'react';

const NotFound = () => {
  return (
    <div className="h-screen flex flex-col justify-center items-center">
      <h1 className="text-3xl font-bold text-center mt-20">
        404 - Page Not Found
      </h1>
      <p className="text-center mt-4">
        The page you are looking for does not exist.
      </p>
    </div>
  );
};

export default NotFound;
