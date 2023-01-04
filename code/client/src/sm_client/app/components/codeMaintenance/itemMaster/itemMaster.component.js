// LINT_TAG 7030D7A8EFA86EA8E75B951D78B1255D2614CFF924C5B81817D711A29A35C238
'use strict';
import template from './itemMaster.html-modified.js';
import controller from './itemMasterState.controller';

let itemMasterComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterComponent;