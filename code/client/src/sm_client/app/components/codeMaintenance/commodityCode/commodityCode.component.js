// LINT_TAG 9C929F07E84AC398340A8826F69D09F6EC875F618ECEE756FDA6F4224A36DF32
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
