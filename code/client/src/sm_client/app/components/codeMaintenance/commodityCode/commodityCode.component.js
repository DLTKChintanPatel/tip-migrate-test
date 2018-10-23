// LINT_TAG 9F030F2A7CDB97170BEDA62E3AC4DFDA714560F50D251A03BADD9177B9B8926D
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
