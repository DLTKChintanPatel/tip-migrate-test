// LINT_TAG BFD6086BBB79201B69A2635985964629EEC91CFE56AAB09ADF9DFEB00575807D
'use strict';
import template from './exportLicensePartNumberRel.html!text';
import controller from './exportLicensePartNumberRel.controller';

let exportLicensePartNumberRelComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default exportLicensePartNumberRelComponent;
