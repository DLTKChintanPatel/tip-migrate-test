// LINT_TAG 2F5BA0C0BF5F95A33DC879DC6B249D971C965A18B3A8177701A9A1E5479FF0A3
'use strict';

import template from './acSecurityGroupNcTypeRel.html!text';
import controller from './acSecurityGroupNcTypeRel.controller';

let acSecurityGroupNcTypeRelComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default acSecurityGroupNcTypeRelComponent;