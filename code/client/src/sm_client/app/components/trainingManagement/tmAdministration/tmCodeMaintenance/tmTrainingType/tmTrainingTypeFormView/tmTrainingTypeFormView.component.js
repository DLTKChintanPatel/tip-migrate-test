// LINT_TAG 1E3659D2CFA4D0F9858A21D71A7DFB043E13A0292090BB09865F985BBEB48CD1
'use strict';
import template from './tmTrainingTypeFormView.html!text';
import controller from './tmTrainingTypeFormView.controller';

let tmTrainingTypeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmTrainingTypeFormViewComponent;
