'use strict';

import template from './assetHome.html!text';
import controller from './assetHome.controller';
import './assetHome.css!';

let assetHomeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetHomeComponent;
