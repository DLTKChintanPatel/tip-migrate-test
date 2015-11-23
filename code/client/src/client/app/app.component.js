'use strict';

import template from './app.html!text';
import 'bootstrap';

import 'bootstrap/css/bootstrap.css!';
import 'DevExpress/bower-devextreme/css/dx.common.css!';
import './app.css!';

let appComponent = function() {
	return {
		template,
		restrict: 'E'
	};
};

export default appComponent;
