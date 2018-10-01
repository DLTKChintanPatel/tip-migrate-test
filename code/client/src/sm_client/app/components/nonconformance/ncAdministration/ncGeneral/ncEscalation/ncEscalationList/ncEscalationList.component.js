// LINT_TAG 1DF51E6B43751350BB5D69B17693750A987EDE3D695F3C520EE7D508A9697349
'use strict';

import template from './ncEscalationList.html!text';
import controller from './ncEscalationList.controller';

let ncEscalationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncEscalationListComponent;