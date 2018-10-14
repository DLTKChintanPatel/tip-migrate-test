'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import ncVoidFormComponent from './ncVoidForm.component';
import ncVoidFormService from './ncVoidForm.svc';

let ncvoidform = angular.module( 'ncvoidform', [
    'ui.router', 'ui.bootstrap', 'ngSanitize','app.common'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ncvoid.ncvoidform', {
                //"abstract": true,
                "url":      '/ncvoidform',
                "template": '<ncvoidform></ncvoidform>'
            } );
    } )
    .directive( 'ncvoidform', ncVoidFormComponent )
    .factory( 'ncVoidFormService', ncVoidFormService.factory );
export default ncvoidform;