# All named tool routes — source locations in working HTML

| Tool | Engine | Layer | Permission | Source lines | Direct tests |
|---|---|---|---|---|---|
| chart.settingsUpdate | application-control | sdk-runtime | control | 1483, 1569, 1615, 7970, 8228, 8924 | not run |
| chart.hitTest | hit-testing | sdk-runtime | read | 1483, 1564, 1613, 7970, 8228, 8982 | read-only invocation: True |
| chart.spatial | spatial | sdk-runtime | read | 1483, 1565, 1614, 7970, 8228, 8983 | read-only invocation: True |
| chart.objects | recognition | sdk-runtime | read | 1483, 1566, 7970, 8228, 8984 | read-only invocation: True |
| chart.gestures | gesture | sdk-runtime | read | 1483, 1567, 7970, 8228, 8985 | read-only invocation: True |
| chart.settingsState | application-control | sdk-runtime | read | 1483, 1568, 7970, 8228, 8986 | read-only invocation: True |
| app.control | application-control | composer-local | local | 1483, 8889, 9048 | not run |
| agent.routing | routing | composer-local | local | 1483, 8887, 8902, 9046 | not run |
| agent.reasoning | reasoning | composer-local | local | 1483, 8888, 8902, 9047 | not run |
| analysis.attention | attention | sdk-runtime | read | 1484, 1499, 1544, 8989, 9007 | read-only invocation: True |
| analysis.temporal | temporal | sdk-runtime | read | 1484, 1500, 1545, 8990 | read-only invocation: True |
| analysis.volatility | volatility | sdk-runtime | read | 1484, 1501, 1546, 8991 | read-only invocation: True |
| analysis.volume | volume | sdk-runtime | read | 1484, 1502, 1547, 8992 | read-only invocation: True |
| analysis.structure | market-structure | sdk-runtime | read | 1484, 1503, 1548, 8993 | read-only invocation: True |
| analysis.multiTimeframe | multi-timeframe | sdk-runtime | read | 1484, 1504, 1525, 1549, 8994 | read-only invocation: True |
| analysis.session | trading-session | sdk-runtime | read | 1484, 1505, 1550, 8995 | read-only invocation: True |
| analysis.dataQuality | market-data | sdk-runtime | read | 1484, 1506, 1545, 8996 | read-only invocation: True |
| analysis.strategy | strategy | sdk-runtime | read | 1484, 1507, 1526, 1551, 8997 | read-only invocation: True |
| analysis.coverage | confidence | sdk-runtime | read | 1484, 1508, 1545, 9001 | read-only invocation: True |
| agent.testing | testing | composer-local | local | 1484, 8884, 8902, 8978 | not run |
| agent.reflect | reflection | composer-local | local | 1484, 8862, 8963 | not run |
| agent.dependencies | dependency | composer-local | local | 1484, 8863, 8924, 8964, 9022, 9023, 9024 | not run |
| agent.conversation | conversation | composer-local | local | 1484, 8864, 8965, 9025 | not run |
| agent.extensions | extension | composer-local | local | 1484, 8865, 8966, 9026 | not run |
| agent.adapter | host-adapter | composer-local | local | 1484, 8866, 8967, 9035 | not run |
| agent.component | component | composer-local | local | 1484, 8867, 9051 | not run |
| agent.transactions | transaction | composer-local | local | 1484, 8868, 8968, 9027 | not run |
| agent.resources | resource | composer-local | local | 1484, 8869, 9044 | not run |
| chart.state | perception | sdk-runtime | read | 1485, 1570, 1636, 7970, 8759, 8967, 8979 | read-only invocation: True |
| chart.bars | reading | sdk-runtime | read | 1485, 1571, 1604, 1611, 1636, 7970, 8759, 8976, 8980, 9042 | read-only invocation: True |
| chart.inspect | reading | sdk-runtime | read | 1485, 1572, 1614, 1636, 7970, 8759, 8981 | read-only invocation: True |
| chart.events | events | sdk-runtime | read | 1485, 1573, 1612, 1636, 7970 | read-only invocation: True |
| chart.scan | scan | sdk-runtime | read | 1485, 1510, 1553, 8902 | read-only invocation: True |
| chart.focus | focus | sdk-runtime | cursor | 1485, 1596, 1614, 7970, 8228, 8925 | not run |
| chart.timeframe | interaction | sdk-runtime | control | 1485, 1574, 1616, 7970, 8228, 8759 | not run |
| chart.type | interaction | sdk-runtime | control | 1485, 1575, 1617, 7970, 8228, 8759 | not run |
| chart.quoteSide | interaction | sdk-runtime | control | 1485, 1576, 1618, 7970, 8228, 8759 | not run |
| chart.indicators | interaction | sdk-runtime | control | 1485, 1577, 1619, 7970, 8228, 8759 | not run |
| chart.zoom | motor | sdk-runtime | control | 1485, 1578, 1620, 7970, 8228, 8759 | not run |
| chart.pan | motor | sdk-runtime | control | 1485, 1579, 1621, 7970, 8228, 8759 | not run |
| chart.reset | motor | sdk-runtime | control | 1485, 1580, 7970, 8228, 8759 | not run |
| drawing.catalog | integration | sdk-runtime | read | 1486, 1581, 1622, 7970, 8228, 8902 | read-only invocation: True |
| drawing.create | drawing | sdk-runtime | draw | 1486, 1582, 1623, 7970, 8159, 8228, 8759, 8902, 8924, 8925, 9054 | not run |
| drawing.undo | drawing | sdk-runtime | draw | 1486, 1583, 7970, 8228, 8902, 9053 | native undo: True |
| drawing.anchorEdit | drawing | sdk-runtime | draw | 1486, 1584, 1624, 7970, 8228, 8902, 8924, 8925, 9054 | not run |
| drawing.style | drawing | sdk-runtime | draw | 1486, 1585, 1625, 7970, 8228, 8759, 8902, 8925 | not run |
| drawing.material | material | sdk-runtime | draw | 1486, 1586, 1630, 7970, 8228, 8902, 8924, 8925 | not run |
| drawing.remove | drawing | sdk-runtime | draw | 1486, 1587, 1626, 7970, 8228, 8759, 8902, 8925, 9053 | not run |
| drawing.write | writing | sdk-runtime | draw | 1486, 1588, 1632, 7970, 8133, 8228, 8925, 9054 | not run |
| drawing.fvg | geometry | sdk-runtime | draw | 1486, 1589, 1633, 7970, 8128, 8228, 8925, 9054 | not run |
| drawing.compose | creative | sdk-runtime | draw | 1486, 1590, 1628, 1634, 7970, 8228, 8924, 8925, 9054 | not run |
| drawing.animate | animation | sdk-runtime | draw | 1486, 1591, 1631, 7970, 8228, 8925, 9053 | not run |
| drawing.verify | verification | sdk-runtime | read | 1486, 1592, 1626, 7970, 8228, 8902, 8925, 9054, 9055 | native persisted verification: True |
| drawing.plan | planning | sdk-runtime | read | 1486, 1593, 1627, 7970, 8228, 8902, 8924, 8925, 9055 | read-only invocation: True |
| drawing.sequence | animation | sdk-runtime | draw | 1486, 1594, 1628, 7970, 8228, 8924, 8925, 9054 | native progressive two-object sequence: True; abort rollback: True; abort removes visual overlay: True; native drawing with cursor denied: True; draw permission revoked mid-animation: True |
| cursor.sweep | scan | sdk-runtime | cursor | 1486, 1595, 1629, 7970, 8228, 8902, 8925 | actual candle sweep: True; scan cleanup: True; bounded particles: True; viewport change cancels sweep: True |
| cursor.inspect | cursor | sdk-runtime | cursor | 1486, 1597, 1614, 7970, 8228, 8759, 8902, 8925 | focus first actual candle: True; focus different target: True; cursor permission denied: True |
| cursor.clear | cursor | sdk-runtime | cursor | 1486, 1598, 7970, 8228, 8759, 8902 | not run |
| analysis.market | market | sdk-runtime | read | 1487, 1511, 1554, 8987 | read-only invocation: True |
| analysis.liquidity | liquidity | sdk-runtime | read | 1487, 1512, 1524, 1556, 9000 | read-only invocation: True |
| analysis.patterns | pattern | sdk-runtime | read | 1487, 1513, 1555, 8988 | read-only invocation: True |
| analysis.research | research | sdk-runtime | read | 1487, 1514, 1557, 8999 | read-only invocation: True |
| analysis.backtest | backtest | sdk-runtime | read | 1487, 1515, 1526, 1551, 1559, 8998 | read-only invocation: True |
| analysis.monitor | monitor | sdk-runtime | read | 1487, 1516, 1527, 1558, 9004 | read-only invocation: True |
| analysis.risk | risk | sdk-runtime | read | 1487, 1517, 1528, 1540, 9005 | read-only invocation: True |
| analysis.simulate | simulation | sdk-runtime | read | 1487, 1518, 1529, 1541, 8924, 9006 | read-only invocation: True |
| analysis.calculate | calculation | sdk-runtime | read | 1487, 1519, 1530, 1538, 8924, 9002 | read-only invocation: True |
| analysis.compare | decision | sdk-runtime | read | 1487, 1520, 1531, 1539, 9003 | read-only invocation: True |
| agent.knowledge | knowledge | composer-local | local | 1488, 8871, 8975, 9008, 9009, 9010, 9011, 9012, 9013, 9014 | not run |
| analysis.economicEvents | economic-events | composer-local | local | 1488, 8885, 8976, 9015, 9016, 9017, 9018, 9019, 9020, 9021, 9036 | not run |
| agent.memorySearch | memory | composer-local | local | 1488, 8872, 8969, 9029, 9030 | not run |
| agent.storageCheck | persistence | composer-local | local | 1488, 8873, 8970, 9038 | not run |
| agent.plan | planning | composer-local | local | 1488, 8874, 8902, 8924, 9050 | not run |
| agent.ui | interactive | composer-local | local | 1488, 8875, 9051 | not run |
| agent.memory | memory | composer-local | local | 1488, 8876, 9052 | not run |
| agent.discover | integration | composer-local | local | 1488, 8877, 8902, 8971, 9033 | not run |
| agent.engines | integration | composer-local | local | 1488, 8878, 8902, 8972, 9034 | not run |
| agent.intent | intent | composer-local | local | 1488, 8879, 8973, 9032 | not run |
| agent.task | task | composer-local | local | 1488, 8880, 8974, 9031 | not run |
| agent.diagnostics | diagnostics | composer-local | local | 1488, 8881, 9043 | not run |
| agent.performance | performance | composer-local | local | 1488, 8882, 9028, 9044 | not run |
| agent.learn | learning | composer-local | local | 1488, 8883, 9049 | not run |
| agent.checkConnection | auth | composer-local | local | 1488, 8886, 9045 | not run |
