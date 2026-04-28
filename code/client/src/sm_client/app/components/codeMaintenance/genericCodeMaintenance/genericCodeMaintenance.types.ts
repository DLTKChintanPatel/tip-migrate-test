import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { DOMAIN_EVENT_TYPES } from "src/sm_client/app/components/common/enums-angular";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { TipGridDataSource } from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";

export type TabInfo = {
    name?: string,
    title?: string;
    url?: string;
    isVisible?: () => boolean;
}

export type CodeMaintenanceGridInfo<TRowData> = {
    gridConfig?: TipGridConfig<TRowData>;
    gridContainer?: string;
    gridGenericName?: string;
    gridHelper?: GridHelper;
    gridDataSource?: TipGridDataSource<any>;
}

export type DomainEventTypes = DOMAIN_EVENT_TYPES.CANCEL_CHANGES
                            | DOMAIN_EVENT_TYPES.CREATE_RECORD
                            | DOMAIN_EVENT_TYPES.RECORD_CHANGED
                            | DOMAIN_EVENT_TYPES.SAVE_CHANGES
                            | DOMAIN_EVENT_TYPES.RECORD_EDITED;

export type BaseQueryData = {
    active?: boolean;
    usingChildren?: boolean;
};