// LINT_TAG B933A5D38FF500C71DB9126EC2F50CC4A60F151180D016BB5C9CA25682672272
'use strict';
import template from './federalSupplyCodeQuery.html-modified.js';
import controller from './federalSupplyCodeQuery.controller';

let federalSupplyCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default federalSupplyCodeQueryComponent;
