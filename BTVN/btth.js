let choice ;
let squads = [

    { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },

    { id: 2, name: "Tran Van B", goals: 5,  position: "MF" },

    { id: 3, name: "Le Van C",   goals: 0,  position: "DF" },

    { id: 4, name: "Pham Van D", goals: 12, position: "FW" },

    { id: 5, name: "Dang Van E", goals: 0,  position: "GK" }

];
const renderData = (squad) => {
    console.log(`Danh sách cầu thủ`);
    squad.forEach((squads) => {
        console.log(`Mã [${squad.id}] - [${squad.name}] ([${squad.position}]): [${squad.goals}] bàn`,

        );
    });
};

const createPlayer = ((squads, player) => {
    squads.unshift(player);
});

const findPlayer =(squads, id) => {
    const player = squads.find((player) => player.id === id);
    return player;  
};

const updateGoal = (squads, id ,goals) => {
    //Tìm kiếm vị trị của phần tử trong mảng
    const playerIndex = squads.findIndex((player) => player.id === id)
    if(playerIndex !== -1 ){
        //tìm thấy
        squads[playerIndex].goals = goals;
        alert(`Đã cập nhật bàn cho cầu thủ ${squads[playerIndex]} thành  ${goals}`)
    }else {
        //không tìm thấy
        console.log(`Không tìm thấy cầu thủ`);
        
    }
};
do {
    choice = +prompt(`--- FOOTBALL MANAGER PRO ---
    1. Xem đội hình
    2. Thêm cầu thủ
    3. Tìm kiếm (theo ID)
    4. Cập nhật bàn thắng
    5. Xóa cầu thủ (Chuyển nhượng)
    0. Thoát

    `)
    switch (choice) {
        case 1:
            
            break;
        case 2:
            //Lấy thông tin từ người dùng
            const name = prompt(`Nhập tên cầu thủ`);
            const goals = +prompt(`Số bàn thắng`);
            const position = prompt(`Nhập tên vị trí`);
            const id = squads.length + 1;
            //Gom tất cả các thông tin trên thành 1 đối tượng
            const newPlayer = {
                id,
                name,
                position,
                goals,
            };
            //Validate dữ liệu

            //Gọi hàm thêm mới
            createPlayer(squads,newPlayer);
            alert(`Thêm cầu thủ thành công`);
            break;
        case 3:
            const playerId = +prompt(`Nhập id cần tìm kiếm`);
            const resultFind = findPlayer(squads, playerId);
            if(resultFind){
                console.log(
                    
                );
                
            }
            break;
        case 4:
            updateGoal(squads, player)
            break;
        case 5:
            break;
        case 0:
            alert(`Thoát chương trình`);
        default:
            alert(`Thoát chương trình`);
            break;
    }
} while (choice !== 0);
