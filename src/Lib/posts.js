import path from "path"
import fs from "fs"
import matter from "gray-matter"

import { remark } from "remark"
import html from "remark-html"



const postDirectory = path.join(process.cwd(), "markdownFiles")

//mdファイルデータを日付昇順で取り出す
export function getSortPostData() {

    //posts配下のファイル名を取得
    const fileNames = fs.readdirSync(postDirectory)
    
    const allPostData = fileNames.map((fileName) => {
         //console.log(allPostData)
        const id = fileName.replace(/\.md$/, "")

        //マークダウンファイルを文字列で読む
        const fullPath = path.join (postDirectory, fileName)
        const fileContents = fs.readFileSync(fullPath, "utf8")

        //メタデータ部分分析
        const matterResult = matter(fileContents)

        //idとデータを返す
        return {
            id, 
            ...matterResult.data,
        }
    })

    //投稿を日付でソート
    return allPostData.sort((a,b) =>{
        if(a.date < b.date){
            return 1;
        } 
        else{
            return -1;
        }
    })
}

export function getAllPostIds() {
    const fileNames = fs.readdirSync(postDirectory)

    return fileNames.map((fileName) =>{
        return {
            params:{
                id: fileName.replace(/\.md$/, "") 
            },
        }
    })
}

export async function getPostData(id){
    const fullPath = path.join(postDirectory, `${id}.md`)
    const fileContents = fs.readFileSync(fullPath, "utf8")

    //投稿のメタデータ解析に gray-matter を使う
    const matterResult = matter(fileContents)

    //マークダウンをHTML文字列に変換するために remark を使う
    const processedContact = await remark()
    .use(html)
    .process(matterResult.content)

    const contentHTML = processedContact.toString()

    return {
        id, contentHTML , ...matterResult.data,
    }
}