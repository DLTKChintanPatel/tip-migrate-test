// LINT_TAG 995B9254FBE942D6C2FA30C61DDD380148B950AF1964C2C73B116F225B6A40CB
'use strict';
import template from './dmHeaderPageFormView.html!text';
import controller from './dmHeaderPageFormView.controller';

let dmHeaderPageFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmHeaderPageFormViewComponent;
