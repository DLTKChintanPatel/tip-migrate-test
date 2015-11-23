'use strict';
import appModule from './app/app';

/*
 * As we are using ES6 with Angular 1.x we can't use ng-app directive
 * to bootstrap the application as modules are loaded asynchronously.
 * Instead, we need to bootstrap the application manually
 */
var container = document.getElementById('app-container');
var noAngularDOM;

angular.element(document).ready(() => {
    /*
    if(System.trace) {
        console.log('System.trace!');
        noAngularDOM = container.cloneNode(true);
        if ((!System.hotReloader)) {
            System.import('capaj/jspm-hot-reloader').then(HotReloader => {
                System.hotReloader = new HotReloader.default('http://localhost:8081/');
                System.hotReloader.on('change', function (name) {
                    console.log(name, 'changed')
                })
            })
        }
    }
    */
    angular.bootstrap(container, [appModule.name]), {
        strictDi: true
    };
});

export function __unload(){
    container = document.getElementById('app-container');
    container.remove();
    document.body.appendChild(noAngularDOM.cloneNode(true));
}
