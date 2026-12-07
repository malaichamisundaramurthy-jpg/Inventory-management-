
import React, { useEffect } from 'react';
import socket from '../services/socket';
import ActivityFeed from '../components/ActivityFeed';
import WorkspaceChat from '../components/WorkspaceChat';

const Workspace = () => {

    useEffect(() => {
        socket.connect();

        return () => {
            socket.disconnect();
        };
    }, []);

    return (
        <div className="p-4 md:p-6 space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-800">
                    Workspace
                </h1>

                <p className="text-sm text-gray-500 mt-1">
                    Live team activities and workspace communication
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ActivityFeed />
                <WorkspaceChat />
            </div>
        </div>
    );
};

export default Workspace;
