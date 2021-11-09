// LINT_TAG 4A3B31D7BB2BE5C5252E333B4ADBAD721D2BFF7CAA16F2E22FBB2B345A25B6D
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.GtAssetToStockRoomRel;
import com.tiptech.tipqadatamodel.dto.GtAssetToStockRoomDTO;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Repository(value = "GtAssetToStockRoomRelDAO")
@Transactional
public class GtAssetToStockRoomRelDAO extends BaseDAO {

    public void saveUpdateGtAssetToStockRoomRel(GtAssetToStockRoomRel gtAssetToStockRoomRel) {
        saveOrUpdate(gtAssetToStockRoomRel);
    }

    public List<GtAssetToStockRoomDTO> getGtAssetToStockRoomRelationList(String toolNum, String stockRoom, String gtType, List<String> buList) {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT A.GT_ASSET_TO_STOCK_ROOM_REL_PK, ");
        sql.append("  A.TOOL_NUM, ");
        sql.append("  A.BUSINESS_UNIT, ");
        sql.append("  A.LOCATION, ");
        sql.append("  A.GTYPE, ");
        sql.append("  A.STOCK_ROOM, ");
        sql.append("  B.LOCATION_DESC, ");
        sql.append("  B.PRIMARY_GT_LOCATION_CONTACT, ");
        sql.append("  B.SECONDARY_GT_LOCATION_CONTACT, ");
        sql.append("  B.ALTERNATE_GT_LOCATION_CONTACT, ");
        sql.append("  B.REVISED_BY, ");
        sql.append("  B.DATE_REVISED ");
        sql.append(" FROM GT_ASSET_TO_STOCK_ROOM_REL A JOIN GT_LOCATION B ");
        sql.append(" ON A.LOCATION = B.LOCATION ");
        sql.append(" AND A.BUSINESS_UNIT = B.BUSINESS_UNIT ");
        sql.append(" AND A.GTYPE = B.GTYPE ");
        sql.append(" AND A.STOCK_ROOM = B.STOCK_ROOM ");
        sql.append(" WHERE A.BUSINESS_UNIT in :businessUnitList ");
        sql.append(" AND A.GTYPE = :gType ");
        sql.append(" AND A.STOCK_ROOM = :stockRoom ");
        sql.append(" AND A.TOOL_NUM = :toolNum");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", buList);
        query.setParameter("toolNum", toolNum);
        query.setParameter("stockRoom", stockRoom);
        query.setParameter("toolNum", toolNum);
        query.setParameter("gType", gtType);
        List<Object[]> queryList = query.list();
        List<GtAssetToStockRoomDTO> response = new ArrayList<>();
        for(Object[] queryResult : queryList) {
            int index = 0;
            GtAssetToStockRoomDTO gtAssetToStockRoomRel = new GtAssetToStockRoomDTO();
            gtAssetToStockRoomRel.setGtAssetToStockRoomRelPk(((Number) queryResult[index++]).longValue());
            gtAssetToStockRoomRel.setToolNum((String) queryResult[index++]);
            gtAssetToStockRoomRel.setBusinessUnit((String) queryResult[index++]);
            gtAssetToStockRoomRel.setLocation((String) queryResult[index++]);
            gtAssetToStockRoomRel.setGtype((String) queryResult[index++]);
            gtAssetToStockRoomRel.setStockRoom((String) queryResult[index++]);
            gtAssetToStockRoomRel.setLocationDesc((String) queryResult[index++]);
            gtAssetToStockRoomRel.setPrimaryGtLocationContact((String) queryResult[index++]);
            gtAssetToStockRoomRel.setSecondaryGtLocationContact((String) queryResult[index++]);
            gtAssetToStockRoomRel.setAlternateGtLocationContact((String) queryResult[index++]);
            gtAssetToStockRoomRel.setRevisedBy((String) queryResult[index++]);
            gtAssetToStockRoomRel.setDateRevised((Date) queryResult[index]);
            response.add(gtAssetToStockRoomRel);
        }
        return response;
    }
}
