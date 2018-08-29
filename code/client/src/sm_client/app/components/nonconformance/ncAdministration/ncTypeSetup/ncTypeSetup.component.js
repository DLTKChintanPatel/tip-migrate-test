'use strict';
import template from './ncTypeSetup.html!text';

let ncTypeSetupComponent = function(){
    return {
		template,
		restrict: 'E',
		scope: {}
	};
};

export default ncTypeSetupComponent;