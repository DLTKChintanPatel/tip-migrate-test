// LINT_TAG 273BD155D4174514ED77C70751892B9B8AF2CD61E735EDB2C8FE9308D094239E
'use strict';
import template from './causeCodeList.html!text';
import controller from './causeCodeList.controller';

let causeCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default causeCodeListComponent;
