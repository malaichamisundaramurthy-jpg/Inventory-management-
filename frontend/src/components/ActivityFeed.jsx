
import React, { useEffect, useState } from 'react';
import socket from '../services/socket';

const ActivityFeed = () => {
    const [activities, setActivities] = useState([]);

    useEffect(() => {
        const handleActivity = (activity) => {
            setActivities((previous) => [
                activity,
                ...previous
            ].slice(0, 20));
        };

        socket.on('activity:new', handleActivity);

        return () => {
            socket.off('activity:new', handleActivity);
        };
    }, []);

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800">
                    Live Activity Feed
                </h2>

                <span className="text-xs text-green-600 font-medium">
                    Live Updates
                </span>
            </div>

            <div className="space-y-3 max-h-80 overflow-y-auto">
                {activities.length === 0 ? (
                    <p className="text-sm text-gray-500 text-center py-8">
                        No recent activities
                    </p>
                ) : (
                    activities.map((activity, index) => (
                        <div
                            key={`${activity.timestamp}-${index}`}
                            className="border-b border-gray-100 pb-3"
                        >
                            <p className="text-sm text-gray-700">
                                {activity.message}
                            </p>

                            <p className="text-xs text-gray-400 mt-1">
                                {activity.timestamp
                                    ? new Date(activity.timestamp).toLocaleString()
                                    : 'Just now'}
                            </p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default ActivityFeed;
