// LINT_TAG CF4A95716E3CBCADC73919D484B71171AC196E67EE66F64099E026631A1395C1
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
