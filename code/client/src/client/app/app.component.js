'use strict';

import template from './app.html!text';
import 'bootstrap';
import 'bootstrap/css/bootstrap.css!';
import 'DevExpress/bower-devextreme/css/dx.common.css!';
import './app.css!';
import controller from './app.controller';

let appComponent = function() {
	return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
};

export default appComponent;
