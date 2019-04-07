// LINT_TAG 4496FF9E18AC6AC7E795CA12BC801C21D01F08C14D7C3CBB85BE26F81BDB6C4B
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ImSetup;
import com.tiptech.tipqadatamodel.domain.TCMInventoryStatus;
import com.tiptech.tipqadatamodel.dto.IMInventoryTransactionRecordDTO;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.hibernate.type.StandardBasicTypes;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "TemperatureControlledMaterialDAO")
@Transactional
public class TemperatureControlledMaterialDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(TemperatureControlledMaterialDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    public List<ImSetup> getImSetupRevisionList(List<String> buList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", buList));
        List<ImSetup> response = queryList(ImSetup.class, conditions);
        response.sort((ImSetup u1, ImSetup u2) -> (u2.getRevision() - u1.getRevision()) < 0 ? -1 : 1);
        return response;
    }

    public ImSetup getImSetupByRevision(long revision, List<String> buList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", buList));
        conditions.add(new QueryCondition(ConditionType.EQ, "revision", revision));
        return querySingle(ImSetup.class, conditions);
    }
    
    public long getMaxImSetupRevision(String businessUnit) {
        StringBuilder sql = new StringBuilder();
        sql.append("SELECT MAX(REVISION) AS MAXSN FROM IM_SETUP WHERE BUSINESS_UNIT = :bu ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addScalar("MAXSN", StandardBasicTypes.LONG);
        query.setParameter("bu", businessUnit);
        Long max = (Long)query.uniqueResult();
        return max == null ? 0L : max;
    }
    
    public List<IMInventoryTransactionRecordDTO> getInventoryRecordForTransactionOut(String inventoryItemNumber, List<String> buList, List<String> withParentBuList) {
        List<IMInventoryTransactionRecordDTO> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT TCM_INVENTORY.INVENTORY_ITEM_NUMBER, ");
        sql.append("        TCM_INVENTORY.INVENTORY_STATUS, ");
        sql.append("        G_ITEM_MASTER.PART_NUMBER, ");
        sql.append("        G_ITEM_MASTER.PART_DESC, ");
        sql.append("        TCM_INVENTORY.LOT_CODE, ");
        sql.append("        TCM_INVENTORY.CONTAINER, ");
        sql.append("        TCM_INVENTORY.SHELF_LIFE_EXPIRATION_DATE, ");
        sql.append("        TCM_INVENTORY.REMAINING_ROOM_MINUTES, ");
        sql.append("        TCM_INVENTORY.PRE_RELEASE_NUMBER, ");
        sql.append("        TCM_INVENTORY.BUSINESS_UNIT, ");
        sql.append("        G_ITEM_MASTER_EXT.SHELF_LIFE_WARNING_DAYS ");
        sql.append(" FROM   TCM_INVENTORY ");
        sql.append("        LEFT JOIN RI_PO_LINE_ITEM ");
        sql.append("               ON ( RI_PO_LINE_ITEM.PO_NUMBER = TCM_INVENTORY.PO_NUMBER ");
        sql.append("                    AND RI_PO_LINE_ITEM.PO_LINE = TCM_INVENTORY.PO_LINE ");
        sql.append("                    AND RI_PO_LINE_ITEM.RELEASE_NUM = TCM_INVENTORY.PO_RELEASE_NUM ");
        sql.append("                    AND RI_PO_LINE_ITEM.BUSINESS_UNIT IN (:withParentBuList) ) ");
        sql.append("        LEFT JOIN G_ITEM_MASTER ");
        sql.append("               ON ( RI_PO_LINE_ITEM.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER ");
        sql.append("                    AND RI_PO_LINE_ITEM.BUSINESS_UNIT IN (:withParentBuList) ) ");
        sql.append("        LEFT JOIN G_ITEM_MASTER_EXT ");
        sql.append("               ON ( G_ITEM_MASTER_EXT.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER ");
        sql.append("                    AND G_ITEM_MASTER_EXT.BUSINESS_UNIT = G_ITEM_MASTER.BUSINESS_UNIT ) ");
        sql.append(" WHERE  TCM_INVENTORY.INVENTORY_ITEM_NUMBER = :inventoryItemNumber ");
        sql.append("        AND TCM_INVENTORY.BUSINESS_UNIT IN (:buList) ");
        sql.append("        AND TCM_INVENTORY.R_STATUS = 'A' ");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("inventoryItemNumber", inventoryItemNumber);
        query.setParameterList("buList", buList);
        query.setParameterList("withParentBuList", withParentBuList);
        List<Object[]> records = query.list();
        for(Object[] record: records) {
            response.add(new IMInventoryTransactionRecordDTO(record, false));
        }
        return response;
    }
    
    public TCMInventoryStatus getInventoryStatus(String inventoryStatus, List<String> buList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", buList));
        conditions.add(new QueryCondition(ConditionType.EQ, "inventoryStatus", inventoryStatus));
        return querySingle(TCMInventoryStatus.class, conditions);
    }

}
