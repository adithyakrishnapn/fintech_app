import React, { useState, useEffect } from 'react'
import exportData from '../services/recentdata'

function userecent() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    useEffect(() => {
        const fetchdata = () => {
            try {
                const recentdata = exportData();
                setData(recentdata);
            }
            catch (error) {
                console.log("Error fetching recent data:", error);
                setError(error);
            } finally {
                setLoading(false);
            }
        }
        fetchdata();
    }, []);
    return { data, loading, error }

}

export default userecent