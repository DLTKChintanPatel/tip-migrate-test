'use strict';

import template from './app.html!text';
import './app.css!';
import 'bootstrap/css/bootstrap.css!';
import 'bootstrap';
import 'DevExpress/bower-devextreme/css/dx.common.css!';
import './devExTheme.css!';

let appComponent = ()=>{
	return {
		template, // because we have a variable name template we can use the shorcut here
		restrict: 'E'
	};
};

export default appComponent;
