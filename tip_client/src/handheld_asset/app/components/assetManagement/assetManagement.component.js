'use strict';
import template from './assetManagement.html!text';

let assetManagementComponent = function(){
	return {
		template,
		restrict: 'E',
		scope: {}
	};
};

export default assetManagementComponent;
