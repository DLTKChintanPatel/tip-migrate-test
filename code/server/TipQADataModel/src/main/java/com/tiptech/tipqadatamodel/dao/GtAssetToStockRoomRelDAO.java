// LINT_TAG 947D3887FD2F43244C7E5506883E1731429423CDDBF66FED178BDE086CF9506
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.GtAssetToStockRoomRel;
import com.tiptech.tipqadatamodel.dto.GtAssetToStockRoomDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Repository(value = "GtAssetToStockRoomRelDAO")
@Transactional
public class GtAssetToStockRoomRelDAO extends BaseDAO {

    public void saveUpdateGtAssetToStockRoomRel(GtAssetToStockRoomRel gtAssetToStockRoomRel) {
        saveOrUpdate(gtAssetToStockRoomRel);
    }

    public GtAssetToStockRoomRel getGtAssetToStockRoomRel(String toolNum, String stockRoom, String gType, String location, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GtAssetToStockRoomRel> criteria = builder.createQuery(GtAssetToStockRoomRel.class);
        Root<GtAssetToStockRoomRel> root = criteria.from(GtAssetToStockRoomRel.class);
        criteria.select(root).where(
                builder.equal(root.get("toolNum"), toolNum),
                builder.equal(root.get("stockRoom"), stockRoom),
                builder.equal(root.get("gtype"), gType),
                builder.equal(root.get("location"), location),
                builder.in(root.get("businessUnit")).value(buList)
        );
        List<GtAssetToStockRoomRel> gtAssetToStockRoomRels =  session.createQuery(criteria).list();
        if(gtAssetToStockRoomRels == null || gtAssetToStockRoomRels.isEmpty()) {
            return null;
        }
        return gtAssetToStockRoomRels.get(0);
    }

    public List<GtAssetToStockRoomDTO> getGtAssetToStockRoomRelationList(String toolNum, String stockRoom, String gType, List<String> buList) {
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
        sql.append(" AND A.TOOL_NUM = :toolNum");
        if(!StringHelper.isNullorEmpty(gType)) {
            sql.append(" AND A.GTYPE = :gType ");
        }
        if(!StringHelper.isNullorEmpty(stockRoom)) {
            sql.append(" AND A.STOCK_ROOM = :stockRoom ");
        }
        sql.append("ORDER BY A.GT_ASSET_TO_STOCK_ROOM_REL_PK");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("toolNum", toolNum);
        query.setParameterList("businessUnitList", buList);
        if(!StringHelper.isNullorEmpty(stockRoom)) {
            query.setParameter("stockRoom", stockRoom);
        }
        if(!StringHelper.isNullorEmpty(gType)) {
            query.setParameter("gType", gType);
        }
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
