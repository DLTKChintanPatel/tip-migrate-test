// LINT_TAG BEE629205F2712F67E6C663445788B6021DE9EBBA304E93D28B1C8DAC81ACDD9
'use strict';

import template from './ncTypeSetupComments.html!text';
import controller from './ncTypeSetupComments.controller';

let ncTypeSetupCommentsComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupCommentsComponent;