// LINT_TAG 96B3F3A83EF077E60B73013E20D35FBA86ACEC72DE3208886569E74D8B8AC51
'use strict';
import template from './statisticalProcessControlModule.html-modified.js';
import controller from './statisticalProcessControlModule.controller';

let statisticalProcessControlModuleComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
			pagescope: '='
		},
		bindToController: true
	};
};

export default statisticalProcessControlModuleComponent;
