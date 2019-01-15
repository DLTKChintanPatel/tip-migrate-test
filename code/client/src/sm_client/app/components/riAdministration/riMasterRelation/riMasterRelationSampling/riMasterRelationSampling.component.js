// LINT_TAG FC84BAD06DA7D5E9DE11B87AE5D7862E620916C5F2F2753FF6AFEB4D39DBF642
'use strict';
import template from './riMasterRelationSampling.html!text';
import controller from './riMasterRelationSampling.controller';

let riMasterRelationSamplingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riMasterRelationSamplingComponent;
