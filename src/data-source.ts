import {DataSource} from "typeorm";
export const dataSource = new DataSource({
    type: "oracle",
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    connectString: process.env.DB_CONNECT_STRING,
    entities:[],
    synchronize: false,
    extra:{
        configDir: process.env.TNS_ADMIN,
        walletLocation: process.env.TNS_ADMIN
    },
});