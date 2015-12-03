import $log from 'hlog';

export default angular.module("ConsoleLogger", [])
    .factory("PrintToConsole", ["$rootScope", function ($rootScope) {
        var handler = { active: true };
        //handler.toggle = function () { handler.active = !handler.active; };
        $rootScope.$on('$destroy', $rootScope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (handler.active) {
                $log.info("$stateChangeStart --- event, toState, toParams, fromState, fromParams");
                $log.info(arguments);
            }
        }));
        $rootScope.$on('$destroy', $rootScope.$on('$stateChangeError', function (event, toState, toParams, fromState, fromParams, error) {
            if (handler.active) {
                $log.info("$stateChangeError --- event, toState, toParams, fromState, fromParams, error");
                $log.info(arguments);
            }
        }));
        $rootScope.$on('$destroy', $rootScope.$on('$stateChangeSuccess', function (event, toState, toParams, fromState, fromParams) {
            if (handler.active) {
                $log.info("$stateChangeSuccess --- event, toState, toParams, fromState, fromParams");
                $log.info(arguments);
            }
        }));
        $rootScope.$on('$destroy', $rootScope.$on('$viewContentLoading', function (event, viewConfig) {
            if (handler.active) {
                $log.info("$viewContentLoading --- event, viewConfig");
                $log.info(arguments);
            }
        }));
        $rootScope.$on('$destroy', $rootScope.$on('$viewContentLoaded', function (event) {
            if (handler.active) {
                $log.info("$viewContentLoaded --- event");
                $log.info(arguments);
            }
        }));
        $rootScope.$on('$destroy', $rootScope.$on('$stateNotFound', function (event, unfoundState, fromState, fromParams) {
            if (handler.active) {
                $log.info("$stateNotFound --- event, unfoundState, fromState, fromParams");
                $log.info(arguments);
            }
        }));
        return handler;
    }]);

