"use client";
import react from "react";
import { Table, Button, Layout, Typography } from "antd";

const { Header, Content, Footer } = Layout;
const { Title, Paragraph } = Typography;

function table_basic() {
    const columns = [
        {
            title: "No.",
            dataIndex: "key",
            key: "key",
        },
        {
            title: "Name",
            dataIndex: "name",
            key: "name",
        },
        {
            title: "Class",
            dataIndex: "class",
            key: "class",
        },
        {
            title: "Score",
            dataIndex: "score",
            key: "score",
        },
    ]
    const dataSource = [
        {
            key: "1",
            name: "Sunaryo",
            class: "11 RPL",
            score: 87,
        },
        {
            key: "2",
            name: "George",
            class: "10 DKV",
            score: 85,
        },
        {
            key: "3",
            name: "Aileen",
            class: "10 Accounting",
            score: 80,
        },
        {
            key: "4",
            name: "Yudah",
            class: "12 DKV",
            score: 90,
        },
        {
            key: "5",
            name: "Sukitata",
            class: "12 Accounting",
            score: 91,
        },
        {
            key: "6",
            name: "aspect",
            class: "11 RPL",
            score: 87,
        },
        {
            key: "7",
            name: "antd",
            class: "10 DKV",
            score: 85,
        },
        {
            key: "8",
            name: "react",
            class: "10 Accounting",
            score: 80,
        },
        {
            key: "9",
            name: "graphql",
            class: "12 DKV",
            score: 90,
        },
        {
            key: "10",
            name: "apollo",
            class: "12 Accounting",
            score: 91,
        },
    ];
    return (
        <div>
            <Header>
                <Title className="dark:invert">Table Basic</Title>
                <Paragraph className=" dark:invert">Assignment 12</Paragraph>
            </Header>
            <Content style={{ borderRadius: "10" }}>
                <Table columns={columns} dataSource={dataSource} pagination={{ pageSize: 5}}/>
            </Content>
        </div>
    );
}

export default table_basic