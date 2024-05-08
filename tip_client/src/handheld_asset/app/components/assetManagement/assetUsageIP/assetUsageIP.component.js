'use strict';

import template from './assetUsageIP.html!text';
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
