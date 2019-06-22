'use strict';

import template from './assetUsageWO.html!text';
import controller from './assetUsageWO.controller';
import './assetUsageWO.css!';

let assetUsageWOComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetUsageWOComponent;
