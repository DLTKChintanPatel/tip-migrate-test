// LINT_TAG AC9B8F7F10CFAF3F76F85CE35038AD6D35BA0D7A88171FA7D677DC3D81431957
'use strict';
import template from './sampling.html-modified.js';
import controller from './sampling.controller';

let samplingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default samplingComponent;
