// LINT_TAG B1A7453BA60F49FB91E056A398FED99CE9245F5520DDC77B19ADD775343BD064
'use strict';
import template from './gageRRChart.html!text';
import controller from './gageRRChart.controller';

let gageRRChartComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default gageRRChartComponent;
