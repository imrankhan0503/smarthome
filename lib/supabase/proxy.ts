import { createServerClient } from '@supabase/ssr'
import { headers } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'
import { Database } from './database.types'



export const updateSession = async(request: NextRequest) => {
    let supabaseResponse = NextResponse.next({request})

    const supabase = createServerClient<Database>(
        process.env.NEXT_PUBLIC_SUPABASE_URL as string,
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY as string,
        {
            cookies: {
                getAll(){
                    return request.cookies.getAll()
                },
                setAll(cookiesToSet){
                    cookiesToSet.forEach( ({name, value}) => request.cookies.set(name, value) )
                    supabaseResponse = NextResponse.next({request})
                    cookiesToSet.forEach( ({name, value, options}) => supabaseResponse.cookies.set(name, value, options) )
                    Object.entries(headers).forEach(([key, value]) => supabaseResponse.headers.set(key, value))
                }
            }
        }
    )

    const {data: {user}, error} = await supabase.auth.getUser()

    const path = request.nextUrl.pathname
    const isAuthPage = path.startsWith("/auth")

    if(!user && !isAuthPage) {
        const url = request.nextUrl.clone()
        url.pathname = "/auth/login"
        return NextResponse.redirect(url)
    }

    if(user && isAuthPage) {
        const url = request.nextUrl.clone()
        url.pathname = "/"
        return NextResponse.redirect(url)
    }


    return supabaseResponse
}