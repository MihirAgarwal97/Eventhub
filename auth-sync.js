// Universal auth sync - runs immediately and on DOM load
(function() {
    function syncAuth() {
        const userJson = localStorage.getItem('user');
        
        if (userJson) {
            try {
                const user = JSON.parse(userJson);
                // Sync to individual items
                localStorage.setItem('userId', user.id);
                localStorage.setItem('userName', user.name);
                localStorage.setItem('userEmail', user.email);
                localStorage.setItem('userPhone', user.phone || '');
                localStorage.setItem('userImage', user.image || '');
                localStorage.setItem('isLoggedIn', 'true');
            } catch(e) {
                console.error('Auth sync error:', e);
            }
        }
    }
    
    // Run immediately
    syncAuth();
    
    // Run again when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', syncAuth);
    }
})();
