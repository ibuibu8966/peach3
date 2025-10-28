import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, subject, message } = body

    // バリデーション
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: '必須項目が入力されていません' },
        { status: 400 }
      )
    }

    // メールアドレスの簡易バリデーション
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: '有効なメールアドレスを入力してください' },
        { status: 400 }
      )
    }

    // ここでは実際のメール送信処理を省略
    // 本番環境では Resend や Nodemailer などを使用してメール送信を実装
    console.log('お問い合わせ受信:', { name, email, subject, message })

    // TODO: 実際のメール送信処理
    // 例: Resend を使用する場合
    // const resend = new Resend(process.env.RESEND_API_KEY)
    // await resend.emails.send({
    //   from: 'noreply@example.com',
    //   to: 'peach.2023.7.19@gmail.com',
    //   subject: `【お問い合わせ】${subject}`,
    //   html: `
    //     <h2>新しいお問い合わせ</h2>
    //     <p><strong>お名前:</strong> ${name}</p>
    //     <p><strong>メールアドレス:</strong> ${email}</p>
    //     <p><strong>件名:</strong> ${subject}</p>
    //     <p><strong>内容:</strong></p>
    //     <p>${message.replace(/\n/g, '<br>')}</p>
    //   `
    // })

    return NextResponse.json(
      { message: 'お問い合わせを受け付けました' },
      { status: 200 }
    )
  } catch (error) {
    console.error('お問い合わせ処理エラー:', error)
    return NextResponse.json(
      { error: 'サーバーエラーが発生しました' },
      { status: 500 }
    )
  }
}
