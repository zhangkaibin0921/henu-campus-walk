// Source-space X/Z in the current survey-data.js. This point is a building/footway
// shared node. Its location is mapped; the identification of a doorway there is inferred.
// The November OSM extract has no explicit entrance/door tags on a campus building.
const entranceEvidence = {
  '计算机大楼报告厅': [{
    x: 554.62,
    z: 551.61,
    source: 'https://www.openstreetmap.org/node/6700809713',
    label: '北侧步道与楼体交点（门位推定）',
    basis: 'footway-endpoint',
    confirmedDoor: false,
    buildingWay: 712688908,
    footway: 712688904
  }]
};
// Visual evidence which does not locate a precise point on any individual facade:
// • 行政楼: north entrance has steps, silver handrails, stone paving and a glazed automatic door.
//   HENU Kaifeng Campus Management Committee 2025 report, pp.19, 50, 122.
// • 教苑餐厅: entrance steps documented on p.14. No compass direction is specified.
// • 化学与分子科学学院: glazed lobby frontage with pale tiled piers and blue safety stripes, p.147.
// https://kfxq.henu.edu.cn/__local/4/51/41/40773BB5ABE7F68487C6B64596E_3D49094B_F9D2B4.pdf
// • 地理与环境学院: entrance photograph shows recessed multi-leaf glass doors, light stone flanking
//   panels, a red-brick side wall, a green stripe and a vertical nameplate on the left.
// https://cep.henu.edu.cn/xuanchuan10.14.pdf#page=9
// • 综合教学楼: the university career-service office explicitly places the entrance at the sunken
//   square, on the west (马可广场) side of the group. No exact door coordinate is supplied.
// https://job.henu.edu.cn/module/newsdetail/id-119214/nid-10093
