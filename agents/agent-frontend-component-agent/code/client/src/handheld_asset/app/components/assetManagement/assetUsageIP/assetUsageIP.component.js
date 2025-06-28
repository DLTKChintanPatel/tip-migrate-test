'use strict';

import template from './assetUsageIP.html';
import controller from './assetUsageIP.controller';
import './assetUsageIP.css!';

let assetUsageIPComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetUsageIPComponent;
