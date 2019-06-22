'use strict';
import template from './letterDistribution.html!text';
import controller from './letterDistribution.controller';

let letterDistributionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default letterDistributionComponent;