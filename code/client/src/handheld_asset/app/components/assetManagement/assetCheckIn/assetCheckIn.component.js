'use strict';

import template from './assetCheckIn.html';
import controller from './assetCheckIn.controller';
import './assetCheckIn.css!';

let assetCheckInComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetCheckInComponent;
