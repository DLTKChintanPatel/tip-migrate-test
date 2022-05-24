'use strict';
import template from './codeMaintenance.html-modified.js';
import controller from './codeMaintenance.controller';

let codeMaintenanceComponent = function(){
	return {
		template,
		restrict: 'E',
		scope: {}
	};
};

export default codeMaintenanceComponent;
