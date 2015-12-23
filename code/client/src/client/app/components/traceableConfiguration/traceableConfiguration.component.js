'use strict';
import template from './traceableConfiguration.html!text';

let traceableConfigurationComponent = function(){
	return {
		template,
		restrict: 'E',
		scope: {}
	};
};

export default traceableConfigurationComponent;
