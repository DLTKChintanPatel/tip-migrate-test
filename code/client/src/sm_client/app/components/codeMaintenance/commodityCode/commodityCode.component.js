// LINT_TAG D4AF3B93155F0C07EAD21A1E9E55CE55E74C0598CFC59DA4325FF70347E92AD6
'use strict';
import template from './commodityCode.html!text';
import controller from './commodityCode.controller';

let commodityCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commodityCodeComponent;
