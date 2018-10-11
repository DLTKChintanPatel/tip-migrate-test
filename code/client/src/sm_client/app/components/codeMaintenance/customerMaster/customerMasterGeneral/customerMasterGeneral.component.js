// LINT_TAG F7E944F9489C32732F2ECFF591F63DD4077DA041841C93D41E695EBCF9DCA2AB
'use strict';
import template from './customerMasterGeneral.html!text';
import controller from './customerMasterGeneral.controller';

let customerMasterGeneralComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default customerMasterGeneralComponent;
