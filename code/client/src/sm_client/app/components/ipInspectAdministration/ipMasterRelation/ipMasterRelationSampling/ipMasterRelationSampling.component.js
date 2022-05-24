// LINT_TAG 7D082973F2302AFBCDEC0203C7A9BF1DA875B31D8542DE07FF98B4D79EEC6630
'use strict';
import template from './ipMasterRelationSampling.html-modified.js';
import controller from './ipMasterRelationSampling.controller';

let ipMasterRelationSamplingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipMasterRelationSamplingComponent;
