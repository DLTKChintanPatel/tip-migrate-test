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
