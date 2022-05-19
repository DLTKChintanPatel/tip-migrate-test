// LINT_TAG 6C2C867DB93DE39FC172427D4788D94B7D2F58F8E1F9760B8506428F5515D070
'use strict';
import template from './ipMaintenanceIdent.html-modified.js';
import controller from './ipMaintenanceIdent.controller';

let ipMaintenanceIdentComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipMaintenanceIdentComponent;
